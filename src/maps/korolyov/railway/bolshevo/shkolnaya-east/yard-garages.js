import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';

import {buildScaffoldPorch} from './corner-house.js';

const {PI} = Math;
const ivory = 0xd6_cf_c3;
const iron = 0x59_46_3d;
const zinc = 0x93_9d_a9;
const slate = 0x69_6b_69;
const white = 0xe6_e1_d7;
const brown = 0x6a_48_36;
const wine = 0x82_3f_35;
const dark = 0x37_2f_2d;
const red = 0x90_42_37;
const peach = 0xbc_67_59;

// гараж выходит прямо к раздвинутым секциям металлических ворот
export const buildDoubleGarage = (builder, {w, l, height: h}) => {
    const {box, metal, matte, level, pose, drum} = builder;
    buildGardenWalls(builder, w, l, h, peach, wallFinish.stucco);
    box(metal, 0x44_3b_39, 0, h + 0.053, 0, w + 0.407, 0.201, l + 0.429);
    box(metal, slate, 0, h + 0.171, 0, w + 0.203, 0.079, l + 0.279);

    pose(0, 0, -l * 0.5, PI, () => {
        for (const x of [-2.156, 2.156]) {
            box(matte, dark, x, 1.277, 0.081, 3.686, 2.641, 0.12);
            box(metal, brown, x, 1.247, 0.15, 3.448, 2.497, 0.067);
            level(165);

            for (let i = 0; i < 31; i++) {
                box(metal, 0x5d_45_3b, x - 1.651 + i * 0.11, 1.247, 0.205, 0.046, 2.473, 0.048);
            }

            box(metal, iron, x, 1.087, 0.249, 0.121, 0.081, 0.052);
            level();
        }

        box(matte, 0x58_4c_44, -0.047, 2.815, 0.072, 0.156, 0.286, 0.123);
        drum(metal, ivory, -0.047, 2.826, 0.139, 0.083, 0.162);
    });
};

const buildStore = (builder, w, l, h, tint, roof, material = wallFinish.timber) => {
    const {box, metal, matte, pose} = builder;
    buildGardenWalls(builder, w, l, h, tint, material);
    buildLeanRoof(builder, w, l, h, 0.078, roof);

    pose(0, 0, -l * 0.5, PI, () => {
        box(matte, dark, 0.467, 1.092, 0.074, 1.611, 2.179, 0.073);
        box(metal, iron, 0.467, 1.086, 0.133, 1.506, 2.094, 0.082);

        for (const y of [0.34, 1.741]) {
            box(metal, 0x39_3e_3d, -0.115, y, 0.177, 0.29, 0.069, 0.056);
        }

        if (w > 5.721) {
            buildCountryWindow(builder, -1.653, 1.667, 0.044, 1.025, 0.721);
        }
    });
};

export const buildBoardStore = (builder, {w, l, height: h}) =>
    buildStore(builder, w, l, h, 0x91_80_6a, zinc);

const buildWestBay = (builder, w, l, h) => {
    const {box, metal, pose} = builder;
    buildGardenWalls(builder, w, l, h, wine, wallFinish.timber);

    buildHippedRoof(builder, w, l, h, {
        hip: 2.584,
        lift: 0.853,
        tint: 0x75_73_72,
        guards: false,
        flues: 0,
    });

    for (const dir of [-1, 1]) {
        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () =>
            buildCountryWindow(builder, -1.347, 1.858, 0.061, 1.22, 1.574),
        );

        box(metal, white, -w * 0.5, 1.615, l * 0.493 * dir, 0.099, 3.36, 0.1);
    }

    pose(-w * 0.5, 0, 0, PI * 0.5, () =>
        buildCountryWindow(builder, -0.033, 1.857, 0.072, 1.37, 1.571),
    );
};

const buildSideWing = (builder, w, l, h, tint, material) => {
    buildGardenWalls(builder, w, l, h, tint, material);

    buildHippedRoof(builder, w, l, h, {
        hip: w * 0.39,
        lift: 1.381,
        tint: zinc,
        guards: false,
        flues: 0,
    });

    builder.pose(0, 0, -l * 0.5, PI, () =>
        buildCountryWindow(builder, -0.115, 1.878, 0.052, 1.602, 1.441),
    );
};

const buildTimberShelter = (builder, w, l, h) => {
    const {box, matte, metal} = builder;

    for (const dir of [-1, 1]) {
        for (const x of [-w * 0.483, 0, w * 0.483]) {
            box(matte, brown, x, h * 0.453, dir * l * 0.459, 0.131, h + 0.297, 0.131);
        }

        for (let i = 0; i < 11; i++) {
            box(
                matte,
                i % 4 ? brown : 0x73_50_31,
                dir * w * 0.485,
                0.174 + i * 0.205,
                0,
                0.073,
                0.116,
                l,
            );
        }
    }

    box(matte, 0x82_60_42, 0, 0.86, 0.27, w - 0.34, 1.763, l - 0.783);
    box(metal, wine, 0, h + 0.031, 0, w + 0.412, 0.127, l + 0.307, 0, -0.116);
};

const buildRedStore = (builder, w, l, h) => {
    buildGardenWalls(builder, w, l, h, 0xb3_8a_72, wallFinish.brick);
    buildGabledRoof(builder, w + 0.642, l + 0.537, h - 0.117, h + 1.462, red, white);

    builder.pose(0, 0, l * 0.5, 0, () =>
        buildCountryWindow(builder, 0.221, 1.911, 0.068, 1.836, 1.334),
    );
};

export const courtBuildings = [
    buildScaffoldPorch,
    buildWestBay,
    (b, w, l, h) => buildStore(b, w, l, h, 0xa8_66_4b, iron, wallFinish.brick),
    (b, w, l, h) => buildSideWing(b, w, l, h, peach, wallFinish.stucco),
    (b, w, l, h) => buildStore(b, w, l, h, 0xb0_77_55, slate, wallFinish.brick),
    (b, w, l, h) => buildStore(b, w, l, h, 0x73_60_47, 0x87_83_70),
    buildTimberShelter,
    buildRedStore,
    (b, w, l, h) => buildSideWing(b, w, l, h, 0x92_64_43, wallFinish.timber),
];
