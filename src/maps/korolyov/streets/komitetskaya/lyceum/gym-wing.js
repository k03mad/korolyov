import {
    buildCondenser,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildFramedGlazing} from '../../../../../city/architecture/gabled-facades.js';
import {buildSchoolRoof} from '../../../buildings/facades/campus.js';

const {PI} = Math;
const buff = 0xcc_ae_8b;
const white = 0xe0_de_d3;
const iron = 0x5d_5a_55;
const sides = [-1, 1];
const top = 9.234;
const skirt = 1.177;

const masonry = (builder, x, w, base, h) =>
    buildElevation(builder, {
        x,
        z: 0.038,
        w,
        base,
        h,
        width: 0,
        tile: wallFinish.silicate,
        color: buff,
    });

const tallLights = (builder, lo, w, n, rise, upper = 8.649) => {
    const {box, metal, matte, level} = builder;
    const step = w / n;

    for (let i = 0; i < n; i++) {
        const x = lo + (i + 0.5) * step;
        const span = step - 0.779;
        const h = upper - rise;
        box(matte, 0x64_5b_51, x, rise + h * 0.5, 0.067, span + 0.169, h + 0.162, 0.084);
        buildFramedGlazing(builder, x, 0.139, span, rise, upper, 3, 1, white);
        level(224);
        box(metal, 0xb6_b8_af, x, rise - 0.074, 0.119, span + 0.179, 0.067, 0.372, 0, 0.132);
        box(metal, 0xef_e9_dc, x, rise + h * 0.5, 0.168, span, 0.117, 0.057);
        level();
    }
};

const classroom = (builder, x, w, n, rows = 2) => {
    buildElevation(builder, {
        x,
        z: 0.05,
        w,
        n,
        base: skirt,
        h: 3.789,
        rows,
        width: 2.536,
        height: 2.357,
        tile: wallFinish.silicate,
        color: buff,
        kind: wallStyle.classroom,
        seed: x * 0.408,
    });
};

const buildRear = builder => {
    const {box, metal, level, concrete} = builder;
    masonry(builder, 0, 61.09, skirt, top - skirt);
    const edge = -30.545;
    // у зала нет нижнего ряда окон, кладка под ними побелена
    tallLights(builder, edge, 28.583, 8, 4.729);

    for (let i = 0; i < 34; i++) {
        const w = 28.589 / 34,
            x = edge + (i + 0.5) * w;

        buildElevation(builder, {
            x,
            z: 0.064,
            w: w + 0.001,
            base: 0.973,
            h: 2.588 + 0.079 * Math.sin(i * 3.351) + 0.108 * Math.cos(i * 0.911),
            tile: wallFinish.whitewash,
            width: 0,
            color: 0xdf_db_d1,
        });
    }

    for (const i of [2, 5, 8]) {
        const x = edge + (i * 28.583) / 8;
        box(concrete, buff, x, 5.044, 0.114, 0.333, 8.086, 0.201);
        box(metal, iron, x, top + 0.037, 0.145, 0.404, 0.089, 0.308);
    }

    classroom(builder, 14.362, 31.681, 8, 1);
    tallLights(builder, -1.498, 31.744, 8, 5.267);
    buildRainPipe(builder, 17.832, top + 0.147, 0.228, 1.249);
    level(258);
    buildCondenser(builder, 2.493, 7.815, 0.164);
    level();
};

// два крыла соединены переходом между внутренними дворами
export const buildGymWing = builder => {
    const {box, concrete, metal, matte, pose} = builder;

    const back = -45.14,
        centre = 1.995,
        front = -30.31;

    const z = (front + back) * 0.5;
    const depth = front - back;
    box(concrete, 0xa5_9c_8d, centre, 0.495, z, 61.123, 1.49, depth + 0.008);
    box(matte, buff, centre, 5.118, z, 61.09, 7.977, depth);
    box(metal, 0x5b_57_52, centre, top - 0.104, z, 61.375, 0.195, depth + 0.533);
    box(matte, 0x73_70_6a, centre, top - 0.007, z, 60.889, 0.117, depth - 0.232);
    pose(centre, 0, back, PI, () => buildRear(builder));

    pose(0, 0, front, 0, () => {
        masonry(builder, 0, 56.981, skirt, top - skirt);
        classroom(builder, -17.168, 22.356, 6);
        masonry(builder, 19.26, 26.56, 0.841, top - 0.841);
        tallLights(builder, 6.127, 26.289, 7, 4.759);
    });

    for (const dir of sides) {
        const edge = dir < 0 ? -28.55 : 32.54;

        pose(edge, 0, z, -dir * PI * 0.5, () => {
            masonry(builder, 0, depth, 0.836, top - 0.124);
            box(matte, buff, 0, top + 0.284, 0, depth + 0.077, 0.669, 0.294);
            box(metal, iron, 0, top + 0.658, 0, depth + 0.259, 0.087, 0.486);
        });
    }

    // ступень кровли над поперечной стеной спортзала
    box(matte, buff, 4.061, top + 0.489, z, 0.433, 1.161, depth);
    box(metal, iron, 4.061, top + 1.104, z, 0.608, 0.117, depth + 0.338);
    box(matte, 0xa9_97_7a, 1.24, top + 0.371, z + 3.475, 5.252, 0.903, 1.378);
    box(metal, iron, 1.24, top + 0.907, z + 3.475, 5.588, 0.181, 1.592);
    const mid = -23.989;
    box(matte, buff, 0.096, 4.52, mid, 11.768, 8.729, 12.681);
    buildSchoolRoof(builder, 0.096, mid, 11.777, 12.709, 9.117, 1);

    for (const dir of sides) {
        pose(0.096 + dir * 5.884, 0, mid, -dir * PI * 0.5, () => {
            classroom(builder, 0, 12.48, 4);
            box(concrete, 0x9d_95_89, 0, 0.697, 0.026, 12.617, 1.033, 0.216);
        });
    }
};
