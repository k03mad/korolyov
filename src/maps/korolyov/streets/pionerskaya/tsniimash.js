import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildCrossingRoof} from '../../../../city/infrastructure/covered-crossing.js';

import {tsniimashCrossing} from './tsniimash-plan.js';

const PLASTER = 0xe6_df_ce;
const TRIM = 0xf2_ed_df;
const SLATE = 0x55_59_5c;
const STONE = 0x9a_91_82;
const INDIGO = 0x2a_40_6c;

const buildOfficeWing = (builder, width, depth, floors, columns, entrance) => {
    const {box, matte, metal, pose} = builder;
    const floor = 3.76;
    const top = floors * floor + 0.79;
    box(matte, PLASTER, 0, top / 2 - 0.44, 0, width - 0.07, top + 0.88, depth - 0.06);

    for (const angle of [0, Math.PI, Math.PI / 2, -Math.PI / 2]) {
        const end = Math.abs(angle) === Math.PI / 2;
        const w = end ? depth : width;
        const z = (end ? width : depth) / 2;
        const skip = entrance && !angle ? 1 : 0;

        pose(0, 0, 0, angle, () => {
            buildElevation(builder, {
                w,
                z,
                base: 0.35 + skip * floor,
                h: floor,
                n: end ? Math.max(2, Math.round(w / 3.5)) : columns,
                rows: floors - skip,
                width: 1.55,
                height: 2.08,
                tile: wallFinish.render,
                kind: wallStyle.classical,
                color: PLASTER,
            });

            box(matte, STONE, 0, 0.07, z, w, 1.22, 0.18);
            box(matte, TRIM, 0, 4.14, z + 0.022, w + 0.24, 0.21, 0.29);
            box(matte, TRIM, 0, top - 0.42, z, w + 0.21, 0.18, 0.24);
            box(matte, TRIM, 0, top - 0.096, z, w + 0.5, 0.27, 0.48);
            box(metal, SLATE, 0, top + 0.075, z, w + 0.55, 0.078, 0.54);
        });
    }
};

const buildCanopy = (builder, x, z, count, width) => {
    const {box, metal, matte, lamp, light} = builder;
    const w = width / count;
    const base = builder.ground(x, z);
    box(matte, STONE, x, base + 0.013, z + 1.38, width + 0.42, 0.48, 2.77);
    box(matte, STONE, x, base + 0.015, z + 3.01, width + 0.69, 0.218, 0.61);
    box(metal, INDIGO, x, 3.83, z + 1.84, width + 0.78, 0.47, 3.87);
    box(metal, SLATE, x, 4.087, z + 1.82, width + 0.94, 0.09, 4.01);

    for (let i = 0; i < count; i++) {
        const u = x + (i - (count - 1) / 2) * w;

        buildShopBay(builder, u, z + 0.147, w, base + 0.246, 3.33, {
            id: 5,
            n: 6,
            door: 2,
            leaves: 2,
            frame: SLATE,
            doorFrame: TRIM,
            transom: 2.44,
            sill: 0.05,
        });

        box(lamp, light(0xff_eb_cf), u, 3.55, z + 2.32, 1.18, 0.083, 0.294);
    }
};

const buildCoveredStairs = builder => {
    const {box, metal, matte, level, glass, rod} = builder;
    const rust = 0x94_4a_2d;

    for (const [, x, z, w, dir] of tsniimashCrossing) {
        builder.pose(x, builder.ground(x, z), z, -0.091 + (dir > 0 ? 0 : Math.PI), () => {
            box(matte, 0x33_2b_26, 0, 0.055, 0, w, 0.24, 4.28);
            box(matte, rust, -w * 0.5, 1.01, 0, 0.12, 2.33, 4.35);

            for (const sign of [-1, 1]) {
                box(matte, STONE, 0, 0.14, sign * 2.12, w, 0.91, 0.27);
                box(glass, 0xa0_59_36, 0, 1.37, sign * 2.14, w, 1.57, 0.085);
                box(metal, SLATE, 0, 2.11, sign * 2.13, w, 0.091, 0.13);
            }

            buildCrossingRoof(builder, w, 2.1, 2.14, {cover: rust, trim: SLATE, hasBackWall: true});

            level(198);

            for (const side of [-1, 1]) {
                for (let i = 0; i <= 6; i++) {
                    box(metal, SLATE, w * (i / 6 - 0.5), 1.37, side * 2.14, 0.075, 1.62, 0.136);
                }

                rod(
                    metal,
                    SLATE,
                    [w / 2, 1.14, 1.84 * side],
                    [w / 2 - 2.52, 0.18, 1.84 * side],
                    0.067,
                );
            }

            level();
        });
    }
};

const buildDriveway = builder => {
    const {box, metal, matte, level} = builder;
    const brick = 0xa7_58_34;

    builder.pose(47.32, 0, 17.68, -0.086, () => {
        box(matte, 0xed_d1_8a, 0, 1.09, 0, 35.04, 3.14, 0.29);

        for (let i = -3; i <= 3; i++) {
            const x = i * 5.82;
            box(matte, brick, x, 1.17, 0, 0.64, 3.31, 0.58);
            box(metal, SLATE, x, 2.86, 0, 0.79, 0.13, 0.76);
        }

        box(metal, SLATE, 0, 2.696, 0, 35.13, 0.085, 0.38);
    });

    builder.pose(69.36, 0, 5.11, -0.014, () => {
        box(metal, 0x63_6c_6b, 0, 1.05, 0, 9.21, 2.55, 0.18);

        for (const s of [-1, 1]) {
            box(matte, brick, s * 4.53, 1.14, 0, 0.55, 3.18, 0.6);
            box(metal, SLATE, s * 4.53, 2.77, 0, 0.74, 0.116, 0.73);
        }

        level(180);

        for (let i = -17; i <= 17; i++) {
            box(metal, SLATE, i * 0.239, 1.16, 0.118, 0.036, 2.35, 0.049);
        }

        level();
    });
};

export const buildTsniimashEntrance = builder => {
    const {box, metal, matte, pose} = builder;
    buildOfficeWing(builder, 39.42, 13.61, 3, 13, true);
    buildGabledRoof(builder, 39.51, 14.18, 12.16, 14.03, SLATE, TRIM, false);

    for (const s of [-1, 1]) {
        pose(s * 24.57, 0, 0, 0, () => {
            buildOfficeWing(builder, 9.91, 17.98, 3, 3, false);

            pose(0, 0, 0, Math.PI / 2, () =>
                buildGabledRoof(builder, 19.18, 10.43, 12.16, 14.02, SLATE, TRIM),
            );

            box(matte, TRIM, 0, 12.31, 9.12, 10.41, 0.216, 0.475);
            box(metal, SLATE, 0, 12.83, 9.06, 0.56, 0.394, 0.07);
            buildRainPipe(builder, 4.61 * s, 11.86, 9.14);
        });
    }

    buildCanopy(builder, 0, 6.83, 5, 36.1);
    builder.panel(builder.letters('ЦНИИмаш'), TRIM, 0, 3.83, 10.63, 3.03, 0.33);

    for (let i = 0; i < 3; i++) {
        box(matte, STONE, 0, 0.08 - i * 0.068, 10.94 + i * 1.22, 37.83, 0.254, 1.26);
    }

    for (const x of [-24.61, 24.51]) {
        box(matte, STONE, x, 0.215, 13.35 - 0.033 * x, 10.15, 0.58, 0.66, -0.033);
    }

    addAddressPlate(builder, 'Пионерская ул.', '4', 24.52, 3.54, 9.155);
    buildCoveredStairs(builder);
    buildDriveway(builder);
};

export const buildTsniimashOffice = builder => {
    const {box, matte, metal} = builder;
    builder.pose(0, 0, -0.809, 0, () => buildOfficeWing(builder, 32.86, 9.72, 2, 10, false));
    buildGabledRoof(builder, 33.85, 11.84, 8.44, 10.29, SLATE, TRIM);
    box(matte, PLASTER, -14.8, 3.93, 4.84, 3.23, 8.97, 1.68);
    box(metal, SLATE, -14.8, 8.43, 4.81, 3.42, 0.19, 2.12);
    buildCanopy(builder, -7.13, 4.09, 2, 10.81);
    addAddressPlate(builder, 'Пионерская ул.', '4 к1', 4.49, 3.52, 4.255);
};
