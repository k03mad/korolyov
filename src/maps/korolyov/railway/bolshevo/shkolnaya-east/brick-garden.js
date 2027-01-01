import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildGardenWalls} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildClimbingVine} from '../school-quarter/grazhdanskaya-corner.js';
import {buildGable} from '../school-quarter/grazhdanskaya.js';

const {PI} = Math;

const ash = 0xdb_d6_c9,
    brick = 0xb1_5b_46,
    bronze = 0x5f_32_25,
    roof = 0x63_47_3b,
    white = 0xe7_e6_df;

const buildBrickWindow = (builder, x, y, z) => {
    const {rod, level, box, matte} = builder;
    buildCountryWindow(builder, x, y, z, 1.036, 1.503, bronze);
    level(168);
    box(matte, 0x90_45_37, x, y + 0.908, z + 0.131, 1.328, 0.097, 0.171);
    const at = t => [x - 0.697 * Math.cos(t * PI), y + 0.973 + 0.47 * Math.sin(t * PI), z + 0.069];

    for (let i = 0; i < 11; i++) {
        rod(matte, i % 2 ? 0xa3_50_40 : 0xc5_79_5e, at(i / 11), at((i + 1) / 11), 0.109, 0.117);
    }

    level();
};

const buildGardenIvy = (builder, x, z, a, h) => {
    const {pose} = builder;
    pose(x, h, z, a, () => buildClimbingVine(builder, h - 0.02, x));

    pose(x + 0.391 * Math.cos(a), h - 0.654, z + 0.391 * Math.sin(a), a, () =>
        buildClimbingVine(builder, h - 1.128, z),
    );
};

const buildBrickWing = (builder, w, l, h) => {
    const {box, matte, pose, metal, level} = builder;
    buildGardenWalls(builder, w, l, h, brick, wallFinish.brick);

    buildHippedRoof(builder, w, l, h, {
        hip: 3.926,
        lift: 3.131,
        tint: roof,
        guards: false,
        flues: 1,
        flue: brick,
    });

    for (const s of [-1, 1]) {
        pose(0, 0, s * l * 0.5, s === 1 ? 0 : PI, () => {
            for (const x of [-4.453, -1.243, 0.768, 3.319]) {
                buildBrickWindow(builder, x, 5.389, 0.039);

                if (s < 0 ? x !== 3.319 : x !== -1.243) {
                    buildBrickWindow(builder, x, 2.087, 0.039);
                }
            }

            for (const y of [3.781, 3.956, 7.179]) {
                box(matte, brick, 0, y, 0.048, w, 0.106, 0.161);
            }

            level(222);

            for (let i = 0; i < 42; i++) {
                box(matte, 0xc2_6c_58, -w * 0.486 + i * 0.286, 7.302, 0.112, 0.156, 0.147, 0.089);
            }

            for (const x of [-4.446, 1.162, 3.334]) {
                box(builder.glass, 0x38_35_31, x, 0.25, 0.079, 0.53, 0.18, 0.059);
            }

            level();
            box(metal, 0x82_42_38, w * 0.484, h * 0.5, 0.135, 0.118, h, 0.119);

            if (s === 1) {
                buildGardenIvy(builder, -3.17, 0.102, 0, h - 0.158);
                buildGardenIvy(builder, 4.623, 0.101, 0, h - 0.638);
            } else {
                buildGardenIvy(builder, -3.45, 0.094, 0, h - 0.205);
                pose(2.619, 0, 0.033, 0, () => buildCountryDoor(builder, 0, bronze, roof));
            }
        });
    }

    pose(w * 0.5, 0, 0, -PI * 0.5, () => {
        for (const x of [-1.063, 1.071]) {
            buildCountryWindow(builder, x, 1.827, 0.059, 1.035, 1.342, bronze);
        }

        for (const y of [3.737, 4.037, 7.191]) {
            box(matte, brick, 0, y, 0.026, l, 0.118, 0.128);
        }

        buildGardenIvy(builder, -2.771, 0.061, 0, h - 0.117);
        buildGardenIvy(builder, 2.195, 0.044, 0, h - 0.514);
    });

    // небольшой слуховой проём выходит к въездной площадке
    pose(0, 0, -2.928, PI, () => {
        box(matte, brick, 0, h + 0.644, -1.069, 2.409, 1.46, 2.138);
        buildGable(builder, 2.395, h + 1.311, h + 2.172, brick, wallFinish.brick);
        buildCountryWindow(builder, 0, h + 0.932, 0.055, 1.207, 0.748, bronze);

        pose(0, 0, -1.022, PI * 0.5, () =>
            buildGabledRoof(builder, 2.544, 2.776, h + 1.237, h + 2.172, roof, bronze, false),
        );
    });
};

// высокий кирпичный дом и более низкий корпус на одном цоколе
export const buildShkolnaya17A = (builder, {height: h, l, w}) => {
    const {box, pose, metal} = builder;

    const low = 6.441,
        span = 12.296;

    pose((w - span) * 0.5, 0, 0, 0, () => buildBrickWing(builder, span, l, h));

    pose(-span * 0.5, 0, 0, 0, () => {
        const length = w - span;
        buildGardenWalls(builder, length, l, low, ash);

        buildHippedRoof(builder, length - 0.833, l, low, {
            hip: 2.326,
            lift: 2.697,
            tint: roof,
            guards: false,
            flues: 1,
            flue: brick,
        });

        pose(0, 0, l * 0.5, 0, () => {
            for (const x of [-5.102, -2.228, 1.163, 4.892]) {
                buildCountryWindow(builder, x, 1.953, 0.044, 1.122, 1.373, white);
                buildCountryWindow(builder, x, 4.728, 0.044, 1.421, 1.38, white);
            }
        });

        pose(0, 0, -l * 0.5, PI, () => {
            for (const x of [-4.834, -1.484, 1.737, 4.786]) {
                buildCountryWindow(builder, x, 4.728, 0.044, 1.383, 1.358);

                if (x < 0) {
                    buildCountryWindow(builder, x, 1.931, 0.035, 1.142, 1.381);
                }
            }

            box(metal, bronze, 3.469, 1.438, 0.085, 4.456, 2.926, 0.109);
            box(metal, 0x65_66_69, 3.469, 1.397, 0.156, 4.253, 2.77, 0.093);

            for (let i = 0; i < 10; i++) {
                box(metal, 0x50_50_54, 3.469, 0.25 + i * 0.258, 0.207, 4.253, 0.035, 0.024);
            }
        });

        pose(-length * 0.5, 0, 0, PI * 0.5, () => {
            for (const y of [1.907, 4.726]) {
                for (const x of [-1.908, 1.861]) {
                    buildCountryWindow(builder, x, y, 0.048, 1.304, 1.325);
                }
            }
        });
    });
};
