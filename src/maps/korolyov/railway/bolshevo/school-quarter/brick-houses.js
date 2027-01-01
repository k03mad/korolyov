import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildGardenWalls} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {buildRailwayPlate, buildYardEntrance} from './yard-entrances.js';
import {brickEntries} from './yard-plan.js';

const {PI} = Math;
const iron = 0x59_4a_44;
const brick = 0xb3_69_4c;
const chalk = 0xe0_de_d3;
const zinc = 0x96_9d_a5;
const smoke = 0x7d_77_70;

const buildBrickWindow = (builder, x, y, w, isOld, hasGrid = false) => {
    const {box, metal, matte, level} = builder;
    const frame = isOld ? 0x95_81_6d : chalk;

    box(builder.brick, 0x96_59_44, x, y, 0.043, w + 0.336, 2.104, 0.154);
    box(matte, 0x49_38_2f, x, y, 0.15, w + 0.178, 1.968, 0.062);
    box(matte, frame, x, y, 0.166, w + 0.112, 1.92, 0.055);
    box(builder.glass, isOld ? 0x50_4b_40 : 0x43_57_62, x, y, 0.193, w, 1.811, 0.055);
    level(184);
    box(matte, frame, x, y + 0.452, 0.237, w, 0.061, 0.033);

    if (w > 0.741) {
        box(matte, frame, x, y, 0.233, 0.059, 1.849, 0.044);
    }

    box(metal, isOld ? smoke : chalk, x, y - 0.978, 0.203, w + 0.122, 0.043, 0.27, 0, 0.067);

    if (hasGrid) {
        for (let i = 0; i < 6; i++) {
            const offset = w * ((i + 0.5) / 6 - 0.5);
            box(metal, 0x48_3e_35, x + offset, y, 0.276, 0.022, 1.878, 0.026);
        }

        for (const offset of [-0.521, 0.521]) {
            box(metal, iron, x, y + offset, 0.277, w + 0.043, 0.026, 0.036);
        }
    }

    level();
};

// лестничное окно занимает два пролёта, а его фронтон выходит выше карниза
const buildBrickStair = (builder, h, tone) => {
    const {box, metal, matte, pose, skin, level} = builder;
    const w = 3.216;
    box(builder.brick, tone, 0, h * 0.488, 0.292, w, h + 0.094, 0.714);

    buildElevation(builder, {
        w,
        z: 0.66,
        h,
        base: 0.039,
        tile: wallFinish.brick,
        width: 0,
        color: tone,
    });

    skin(builder.brick, tone, [
        [
            [-w * 0.5, h - 0.053, 0.646],
            [w * 0.5, h - 0.053, 0.646],
        ],
        [
            [-0.014, h + 1.236, 0.646],
            [0.014, h + 1.236, 0.646],
        ],
    ]);

    box(matte, 0x55_45_3d, 0, h + 0.412, 0.687, 0.256, 0.311, 0.089);

    for (const dir of [-1, 1]) {
        box(metal, zinc, dir * 0.923, h + 0.536, -0.647, 2.383, 0.121, 3.54, 0, 0, -0.632 * dir);
    }

    pose(0, 0, 0.692, 0, () => buildYardEntrance(builder, 2.151, 0xe3_d6_c6, 0x69_3b_30, true));
    box(builder.brick, 0x9a_58_43, 0, 4.997, 0.773, 1.644, 3.483, 0.221);
    box(matte, 0x78_63_55, 0, 4.987, 0.888, 1.436, 3.297, 0.091);
    box(builder.glass, 0x47_48_3e, 0, 4.987, 0.951, 1.235, 3.122, 0.084);

    level(173);

    for (const y of [4.091, 4.924, 5.742]) {
        box(matte, smoke, 0, y, 1.002, 1.279, 0.058, 0.062);
    }

    box(matte, smoke, 0, 4.977, 1.004, 0.063, 3.178, 0.056);
    level();
};

const buildRearBrickWindows = (builder, w, h, count) => {
    const {pose, box, metal} = builder;
    const n = count === 4 ? 20 : 11;

    for (let i = 0; i < n; i++) {
        const x = ((i - (n - 1) * 0.5) * (w - 4.483)) / (n - 1);

        for (const y of [1.971, 5.43]) {
            buildBrickWindow(
                builder,
                x,
                y,
                i % 4 === 2 ? 0.875 : 1.324,
                (i + (y > 4 ? 1 : 0)) % 3 === 0,
            );
        }

        if (i % 5 === 1) {
            pose(x, 0, 0, 0, () => {
                box(metal, 0x70_50_48, 1.045, h * 0.483, 0.314, 0.098, h + 0.057, 0.114);
            });
        }
    }
};

export const buildRedBrickHouse = (builder, {id, w, l, height: h}) => {
    const {box, pose, metal} = builder;
    const isLong = id === 5807;
    const entries = brickEntries.get(id);
    const tone = isLong ? 0xad_62_4d : brick;
    buildGardenWalls(builder, w, l, h, tone, wallFinish.brick);

    buildHippedRoof(builder, w, l, h, {
        flues: isLong ? 7 : 4,
        guards: false,
        tint: isLong ? 0x7b_7f_82 : zinc,
        lift: 1.968,
        hip: 5.497,
        flue: 0xb4_84_63,
    });

    pose(0, 0, l * 0.5, 0, () => {
        for (const x of entries) {
            pose(x, 0, 0, 0, () => buildBrickStair(builder, h, tone));
        }

        const segments = [-w * 0.5, ...entries, w * 0.5];

        for (let i = 1; i < segments.length; i++) {
            const left = segments[i - 1] + (i === 1 ? 0.162 : 1.61);
            const right = segments[i] - (i === segments.length - 1 ? 0.16 : 1.61);
            const count = right - left > 10 ? 4 : 3;

            for (let j = 0; j < count; j++) {
                const x = left + (right - left) * ((j + 0.5) / count);
                const small = count === 3 && j === 1;

                buildBrickWindow(
                    builder,
                    x,
                    1.935,
                    small ? 0.705 : 1.156,
                    (j + i) % 4 === 0,
                    j === 2,
                );

                buildBrickWindow(
                    builder,
                    x,
                    5.425,
                    small ? 0.706 : 1.158,
                    i === segments.length - 1 || j === 0,
                );
            }
        }

        if (!isLong) {
            buildRailwayPlate(builder, w * 0.5 - 1.071, 3.336, 0.202, 'Железнодорожная', '5/2');
        }

        for (const x of entries) {
            box(metal, 0x84_5d_49, x + 1.855, h * 0.492, 0.269, 0.125, h + 0.082, 0.129);
        }
    });

    pose(0, 0, -l * 0.5, PI, () => buildRearBrickWindows(builder, w, h, entries.length));

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            if (dir > 0 && !isLong) {
                buildElevation(builder, {
                    w: 3.164,
                    z: 0.069,
                    h: 1.365,
                    base: 1.035,
                    tile: wallFinish.whiteBrick,
                    width: 0,
                    color: 0xdf_d8_c8,
                });
            } else {
                for (const y of [2.023, 5.348]) {
                    for (const x of [-2.121, 2.371]) {
                        buildCountryWindow(builder, x, y, 0.049, 1.034, 1.687, 0xd1_c4_af);
                    }
                }
            }
        });
    }
};
