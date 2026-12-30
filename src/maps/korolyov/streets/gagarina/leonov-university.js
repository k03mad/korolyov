import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {arch, roundLight, gabled} from '../../../../city/architecture/vaulted-porch.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {tracedWalls, casements, masonryStairs} from '../../buildings/facades/civic-facades.js';

const {PI} = Math,
    sides = [-1, 1];

const brick = 0xa7_4c_38;
const buff = 0xe6_c6_a1;
const white = 0xe7_e6_de;
const flint = 0x9b_94_8b;
const iron = 0x43_3f_41;
const gold = 0xe1_b2_55;
const ruby = 0x97_2d_39;
const blue = 0x25_45_88;

const facing = (builder, x, y, z, w, h, color = brick) => {
    buildElevation(builder, {
        x,
        z,
        w,
        n: Math.ceil(w / 2.611),
        base: y,
        h,
        rows: 1,
        width: 0,
        tile: wallFinish.whiteBrick,
        color,
        seed: y * 0.823 + x,
    });
};

const colours = builder => {
    const insignia = builder.graphic('leonov-court-banner', 160, 320, (ctx, w, h) => {
        ctx.fillStyle = '#213975';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#ae343e';
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(w, h * 0.532);
        ctx.lineTo(w, h);
        ctx.fill();
        ctx.strokeStyle = '#e7e5d7';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.388, 49, 0, 2 * PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(80, 124, 80, 17, -1, 0, 2 * PI);
        ctx.stroke();
        ctx.fillStyle = '#fbebca';
        ctx.beginPath();
        ctx.arc(111, 80, 10, 0, PI * 2);
        ctx.fill();
        ctx.font = 'bold 22px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('МГОТУ', 80, 259);
    });

    for (const s of sides) {
        const u = s * 5.122;
        builder.rod(builder.metal, iron, [u, 3.588, 0.16], [u + s * 0.828, 5.584, 0.511], 0.053);

        builder.pose(u, 4.429, 0.46, -s * 0.266, () => {
            builder.panel(insignia, white, s * 0.628, 0, 0.022, 0.941, 1.839);

            builder.box(
                builder.matte,
                s < 0 ? ruby : blue,
                s * 0.628,
                0,
                -0.013,
                0.938,
                1.843,
                0.03,
            );

            for (const h of [-0.945, 0.941]) {
                builder.box(builder.metal, iron, s * 0.523, h, -0.024, 1.182, 0.043, 0.059);
            }
        });
    }
};

// the pointed cornice stands proud of the flat roof
const leonovEntry = (builder, w) => {
    const {box, metal, matte} = builder;
    facing(builder, 0, 0.481, 0.062, w, 14.842);
    gabled(builder, 0, 15.284, 0.116, w, 1.088, 2.526, brick, 0x55_53_58, white, 0.131);

    for (const s of sides) {
        for (let i = 0; i < 4; i++) {
            const u = 0.212 + 1.864 * i;
            box(matte, buff, u * s, 17.245 - 0.387 * u, 0.166, 0.35, 0.702, 0.137);
        }

        for (const [x, y, a, h] of [
            [4.653, 0.531, 3.028, 3.084],
            [5.27, 3.755, 1.813, 2.435],
            [2.701, 7.745, 0.741, 1.707],
        ]) {
            facing(builder, s * x, y, 0.121, a, h, buff);
        }
    }

    buildChannelLetters(
        builder,
        'ТЕХНОЛОГИЧЕСКИЙ УНИВЕРСИТЕТ',
        0,
        12.747,
        0.165,
        9.522,
        0.493,
        gold,
        iron,
        0.096,
        2.118,
        false,
    );

    roundLight(builder, 0, 0.152, 7.731, 2.451, 4.566, {
        rise: 2.021,
        lintel: buff,
        jamb: 0.344,
        bays: 4,
        frame: white,
    });

    box(matte, buff, 0, 8.94, 0.39, 0.449, 2.764, 0.167);

    arch(builder, 0, 3.897, 0.424, 2.324, 0.257, {
        rim: buff,
        rise: 2.018,
        width: 0.504,
        fill: 0x45_49_47,
        top: 0,
    });

    arch(builder, 0, 3.894, 0.426, 2.225, 0.25, {
        rise: 1.955,
        width: 0.103,
        rim: white,
        fill: 0x40_55_65,
        top: 0,
    });

    for (let i = 1; i <= 7; i++) {
        const a = (PI * i) / 8;

        builder.rod(
            metal,
            white,
            [0, 3.923, 0.418],
            [Math.cos(a) * 2.221, 3.923 + 1.957 * Math.sin(a), 0.418],
            0.066,
        );
    }

    buildShopBay(builder, 0, 0.188, 4.457, 0.571, 3.366, {
        n: 4,
        frame: white,
        door: 1,
        leaves: 2,
        transom: 2.365,
        sill: 0.032,
        id: 6,
    });

    for (const u of [-1, 1]) {
        box(matte, buff, u * 2.503, 2.237, 0.307, 0.416, 3.439, 0.309);
        box(metal, white, u * 0.557, 1.069, 0.363, 1.027, 0.968, 0.069);
        box(metal, white, u * 1.684, 1.504, 0.352, 1.064, 0.052, 0.059);
        box(metal, iron, u * 0.148, 1.82, 0.441, 0.047, 0.546, 0.043);
    }

    box(metal, white, 0, 3.912, 0.439, 4.638, 0.135, 0.12);
    masonryStairs(builder, 0, 0.573, 1.236, 3, 7.574);
    box(builder.concrete, flint, 0, 0.105, 0.749, 7.496, 0.932, 1.503);

    for (const s of sides) {
        const x = s * 2.948;
        builder.drum(matte, 0xe5_dc_ce, x, 3.502, 2.07, 0.424, 5.995, 0.415, 20);
        builder.drum(builder.concrete, flint, x, 0.672, 2.07, 0.51, 0.237, 0.531, 16);
        box(matte, buff, x, 6.244, 2.072, 0.944, 0.22, 0.932);
    }

    facing(builder, 0, 6.413, 2.732, 7.613, 0.884, buff);
    box(matte, buff, 0, 6.841, 1.394, 7.569, 0.912, 2.599);
    box(metal, iron, 0, 7.362, 1.318, 7.847, 0.144, 2.836);

    for (const s of sides) {
        box(metal, 0x73_70_6a, s * 3.409, 7.604, 1.729, 0.437, 0.199, 0.313, 0, 0.31);
        box(builder.lamp, builder.light(0xff_ed_b5), s * 1.476, 6.348, 1.419, 0.543, 0.071, 0.312);

        for (let j = 0; j < 2; j++) {
            box(metal, blue, s * (4.422 + j * 1.064), 2.139, 0.208, 0.919, 0.774, 0.064);
        }
    }

    builder.panel(builder.letters('МГОТУ'), white, 4.426, 2.257, 0.268, 0.772, 0.237);
    builder.panel(builder.letters('КОРПУС 2'), white, 5.488, 2.257, 0.268, 0.838, 0.193);
    colours(builder);
};

const redWing = (builder, i, w) => {
    const {box, metal} = builder;
    const side = i === 5 || i === 7 || i === 9;
    const end = i === 4 || i === 0;
    let n;

    if (side) {
        n = i === 9 ? 6 : 5;
    } else {
        n = Math.max(1, Math.floor(w / 2.391));
    }

    const width = side || end ? w - 2.147 : w - 0.367;
    const height = 3.401;

    const strip = (y, rows, tint, n0 = n, skip = 0) => {
        casements(builder, 0, 0.099, width, rows, {
            n: n0,
            base: y,
            h: height,
            tint,
            width: skip ? 0 : 1.411,
            height: 1.889,
            cap: 0,
            plinth: 0,
            tile: wallFinish.whiteBrick,
            seed: 0.911 * i,
            units: side ? 0.037 : 0.063,
            sill: white,
        });
    };

    const ochre = side && i !== 5 ? buff : brick;
    facing(builder, 0, 0.391, 0.038, w, 14.929);

    if (i === 11 || i === 10) {
        return;
    }

    strip(0.642, 1, i === 9 ? buff : brick, n, i === 6);
    strip(0.642 + height, 1, brick);
    strip(0.642 + height * 2, 2, ochre);

    if (end) {
        for (const s of sides) {
            facing(builder, s * (w * 0.5 - 0.629), 0.541, 0.132, 0.426, 14.769, buff);
            facing(builder, s * (w * 0.5 - 1.144), 0.614, 0.121, 1.611, 3.289, buff);
        }

        if (i === 4) {
            buildCondenser(builder, -1.23, 7.513, 0.121, 1, 0.97);
        }
    }

    if (i === 8 || i === 5) {
        const y = 15.287;
        box(builder.matte, brick, 0, y + 0.668, -0.482, 5.273, 1.488, 1.247);
        box(metal, iron, 0, y + 1.463, -0.434, 5.548, 0.132, 1.468);

        for (const h of [y - 0.525, y + 1.129]) {
            box(builder.matte, buff, 0, h, 0.17, 4.711, 0.093, 0.13);
        }

        for (const s of sides) {
            box(builder.matte, buff, s * 2.344, y + 0.322, 0.166, 0.076, 1.62, 0.117);
        }

        box(builder.matte, buff, 0, y + 0.317, 0.172, 2.096, 0.31, 0.14);
    }

    if (i === 9 || i === 6) {
        box(builder.matte, iron, 0, 1.329, 0.2, 2.182, 2.785, 0.199);

        for (const sidesSide of sides) {
            box(metal, flint, sidesSide * 0.138, 1.224, 0.352, 0.035, 0.462, 0.137);
        }

        box(metal, 0x8c_58_47, 0, 3.076, 0.959, 4.318, 0.134, 2.073, 0, 0.073);
    }

    box(metal, iron, 0, 15.391, 0, w + 0.142, 0.116, 0.22);
};

const spiral = (i, j) => {
    const a = PI * (i / 16 - 0.5),
        r = 1.124 + j * 0.491;

    return [0.428 + Math.cos(a) * r, 1.546 - 0.0392 * i + 0.241 * j * j, 1.124 + Math.sin(a) * r];
};

const spiralSlide = builder => {
    const {box, metal, matte} = builder;
    const red = 0xc8_39_25;
    const green = 0x36_87_71;
    builder.level(332);

    for (const s of sides) {
        for (const v of [-1, 1]) {
            box(metal, green, -0.851 + s * 0.676, 1.463, v * 0.697, 0.09, 3.182, 0.087);
        }

        box(matte, red, -0.787 + s * 0.371, 3.117, 0, 1.033, 0.162, 1.942, 0, 0, -s * 0.079);
        box(metal, green, -0.874, 2.273, s * 0.723, 1.414, 0.069, 0.076);
        box(matte, red, -0.79, 1.883, s * 0.721, 1.266, 0.581, 0.057);
        builder.rod(metal, green, [-3.315, 0.096, 0.585 * s], [-1.533, 1.588, 0.585 * s], 0.108);
        builder.rod(metal, red, [-3.195, 0.799, 0.585 * s], [-1.541, 2.239, 0.585 * s], 0.077);

        for (let i = 0; i < 5; i++) {
            const u = -3.185 + 0.386 * i;

            builder.rod(
                metal,
                green,
                [u, 0.229 + 0.315 * i, s * 0.584],
                [u, 0.815 + 0.323 * i, s * 0.585],
                0.054,
            );
        }
    }

    for (let i = 0; i < 7; i++) {
        box(metal, green, -3.209 + i * 0.262, 0.203 + 0.218 * i, 0, 0.316, 0.114, 1.246);
    }

    box(matte, green, -0.845, 1.491, 0, 1.37, 0.158, 1.494);

    const lines = Array.from({length: 7}, (_, i) =>
        Array.from({length: 31}, (_itemValue, j) => spiral(j, (i - 3) / 3)),
    );

    builder.skin(matte, red, lines, true);

    for (const line of [lines[0], lines[6]]) {
        builder.line(matte, red, line, 0.154, 0.144, 6);
    }

    box(matte, red, 0.127, 1.48, 0, 0.663, 0.153, 0.966);

    for (const [u, v, h] of [
        [0.28, 0, 1.452],
        [1.455, 0.972, 0.86],
        [0.427, 1.121, 2.482],
    ]) {
        builder.drum(metal, green, u, h * 0.5, v, 0.112, h, 0.117, 7);
    }

    builder.level();
};

export const buildLeonovUniversityBuilding2 = (builder, building) => {
    builder.pose(-32.882, builder.ground(-32.882, 1.038), 1.038, 0, () => spiralSlide(builder));

    tracedWalls(builder, building, 15.346, brick, (i, w) => {
        if (i === 2) {
            leonovEntry(builder, w);
        } else {
            redWing(builder, i, w);
        }
    });

    for (const [x, z, width, depth] of [
        [-13.98, 2.263, 5.276, 5.542],
        [5.956, -17.438, 4.983, 3.077],
        [14.49, 3.118, 4.155, 4.794],
        [-5.299, -1.375, 4.133, 3.508],
    ]) {
        builder.box(builder.matte, brick, x, 16.181, z, width, 1.789, depth);
        builder.box(builder.metal, 0x60_58_54, x, 17.094, z, width + 0.266, 0.143, depth + 0.293);
        builder.level(343);

        for (const side of sides) {
            for (let k = 0; k < 5; k++) {
                builder.box(
                    builder.metal,
                    iron,
                    x + side * width * 0.293,
                    16.228 + 0.129 * k,
                    z + depth * 0.501,
                    0.848,
                    0.092,
                    0.098,
                );
            }
        }

        builder.level();
    }
};
