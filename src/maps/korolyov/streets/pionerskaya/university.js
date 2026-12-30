import {buildCondenser, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';

import {
    UNIVERSITY_PORTICO,
    UNIVERSITY_FRONT_LINE,
    UNIVERSITY_GATE_LINE,
} from './university-plan.js';

const graphite = 0x38_37_3b;
const paving = 0xb3_a9_9b;
const brass = 0xb9_a6_8b;
const stone = 0xc4_b4_9e;
const blue = 0x12_24_4c;
const steel = 0x96_9d_a4;
const metallic = 0x60_64_65;
const beam = 15.874;
const windowStep = 2.977;
const course = 3.352;
const sill = 1.397;

const collegeSigns = builder => {
    const name = builder.graphic('pilot college letters', 1536, 89, (ctx, w, h) => {
        ctx.font = '900 74px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (const [color, x, y] of [
            ['#172c3e', 0, 4],
            ['#2d7a93', -2, 1],
            ['#6fb9d8', 1, -1],
        ]) {
            ctx.fillStyle = color;

            ctx.fillText(
                'ТЕХНОЛОГИЧЕСКИЙ УНИВЕРСИТЕТ им. А.А. ЛЕОНОВА',
                w * 0.5 + x,
                h * 0.51 + y,
                w - 9,
            );
        }
    });

    const line = (key, text, size, length = 512) =>
        builder.graphic(`admission ${key}`, length, 128, (ctx, w, h) => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = `bold ${size}px Arial`;
            ctx.fillStyle = '#fffcf2';

            text.forEach((v, i) =>
                ctx.fillText(
                    v,
                    w * 0.5,
                    h * 0.5 + (i + 0.5 - text.length * 0.5) * size * 1.092,
                    w * 0.928,
                ),
            );
        });

    const center = line('desk', ['ПРИЁМНАЯ КОМИССИЯ'], 58, 627);
    const left = line('left', ['ТЕХНОЛОГИЧЕСКИЙ', 'УНИВЕРСИТЕТ', 'ИМЕНИ А.А. ЛЕОНОВА'], 26, 377);

    const right = line(
        'right',
        ['КОЛЛЕДЖ КОСМИЧЕСКОГО', 'МАШИНОСТРОЕНИЯ', 'И ТЕХНОЛОГИЙ'],
        24,
        384,
    );

    const door = line(
        'door',
        ['ТЕХНОЛОГИЧЕСКИЙ УНИВЕРСИТЕТ', 'имени А.А. ЛЕОНОВА', 'Пионерская улица, д. 8'],
        27,
        452,
    );

    return {name, center, left, right, door};
};

const flags = builder => {
    const {skin, rod, metal, matte} = builder;

    for (const s of [-1, 1]) {
        rod(metal, steel, [s * 0.092, 9.266, 0.151], [s * 0.581, 10.719, 1.421], 0.044, 0.044, 6);

        const shades =
            s < 0 ? [0xee_ee_ea, 0x24_3b_91, 0x9c_20_25] : [0x1d_33_75, 0x29_3d_7c, 0x1e_31_71];

        for (let i = 0; i < 3; i++) {
            const rows = [0, 1].map(t =>
                [0, 1, 2, 3, 4, 5].map(j => {
                    const f = (i + t) / 3;
                    const d = j * 0.2;

                    return [
                        s * (0.553 - f * 0.165 + 0.271 * d + 0.088 * Math.sin(d * 8 + f * 3)),
                        10.655 - f * 0.572 - d * 0.631 - 0.036 * Math.cos(d * 7),
                        1.371 - f * 0.503 + 0.764 * d + 0.087 * Math.sin(d * 8 + f),
                    ];
                }),
            );

            skin(matte, shades[i], rows);
        }
    }
};

const door = (builder, x, y, z) => {
    const {metal, box} = builder;
    box(builder.matte, 0x18_1b_1e, x, y + 1.184, z, 1.938, 2.38, 0.138);

    for (const s of [-1, 1]) {
        const u = x + s * 0.433;
        box(metal, 0x37_36_36, u, y + 1.134, z + 0.079, 0.863, 2.255, 0.148);
        box(metal, 0x41_40_3e, u, y + 1.139, z + 0.166, 0.81, 2.18, 0.032);
        box(metal, steel, x + 0.129 * s, y + 1.035, z + 0.199, 0.037, 0.387, 0.054);

        for (const v of [0.843, 1.215]) {
            box(metal, steel, x + 0.129 * s, y + v, z + 0.157, 0.049, 0.043, 0.115);
        }
    }

    box(metal, steel, x, y + 2.335, z + 0.073, 1.917, 0.057, 0.237);
    box(metal, 0x15_1b_1c, x + 0.332, y + 2.274, z + 0.173, 0.264, 0.098, 0.107);
    box(metal, brass, x - 1.325, y + 1.268, z + 0.107, 0.392, 0.715, 0.091);
};

const handrails = (builder, x, u, z) => {
    const {rod, metal} = builder;

    for (const d of [x, (u + x) * 0.5, u]) {
        rod(metal, steel, [d, 0.641, z], [d, 1.607, z], 0.057, 0.057, 7);
        builder.drum(metal, steel, d, 0.772, z, 0.095, 0.105, 0.093, 7);
    }

    for (const y of [0.888, 1.144, 1.577]) {
        rod(metal, steel, [x, y, z], [u, y, z], 0.049, 0.049, 8);
    }
};

const porch = builder => {
    const {box, metal, matte, granite, panel, level} = builder;
    const signs = collegeSigns(builder);
    box(matte, brass, 0, 2.206, 0.316, 12.119, 3.719, 0.779);
    box(granite, 0xb5_ab_9d, 0, 0.736, 0.343, 12.175, 1.362, 0.813);
    box(metal, 0xee_e8_db, 0, 1.435, 0.715, 12.156, 0.063, 0.071);

    for (let i = -6; i <= 6; i++) {
        box(metal, 0xe3_de_ce, 0.989 * i, 2.369, 0.722, 0.047, 3.133, 0.075);
    }

    box(granite, paving, 0, 0.262, 2.279, 13.114, 0.916, 3.437);

    for (let j = 0; j < 4; j++) {
        const y = 0.659 - 0.157 * j;
        box(granite, stone, 0, y - 0.165, 4.049 + 0.336 * j, 13.419, 0.32, 0.412);
        box(metal, metallic, 0, y - 0.018, 4.234 + 0.336 * j, 13.424, 0.041, 0.046);
    }

    for (const s of [-1, 1]) {
        door(builder, 4.857 * s, 0.717, 0.804);
        box(matte, 0xc3_ac_6c, 4.858 * s, 0.723, 2.739, 1.771, 0.014, 0.327);
        box(builder.glass, 0x35_47_49, s * 6.442, 2.352, 0.492, 0.604, 3.361, 0.479);
    }

    // enamel fascia on a deep canopy, interrupted by raised side boards
    box(metal, brass, 0, 4.138, 2.028, 16.403, 0.33, 3.801);
    box(metal, blue, 0, 4.504, 3.779, 16.367, 1.048, 0.271);
    box(metal, steel, 0, 3.977, 3.793, 16.417, 0.058, 0.372);
    box(metal, metallic, 0, 4.313, 2.001, 16.478, 0.073, 3.312);

    for (const s of [-1, 1]) {
        const x = 4.859 * s;
        box(metal, blue, x, 4.708, 3.885, 4.278, 1.477, 0.175);

        for (const d of [-1, 1]) {
            box(metal, steel, x + d * 2.144, 4.708, 3.97, 0.057, 1.522, 0.052);
            box(metal, steel, x, 4.708 + d * 0.726, 3.972, 4.344, 0.042, 0.062);
        }

        panel(s < 0 ? signs.left : signs.right, 0xff_fc_fa, x, 4.703, 3.981, 4.175, 1.373);
    }

    panel(signs.center, 0xff_fe_fa, 0.016, 4.555, 3.932, 5.25, 0.955);

    for (const y of [7.832, 8.088]) {
        box(metal, graphite, 0, y, 0.392, 17.521, 0.075, 0.061);
    }

    panel(signs.name, 0xff_ff_ff, 0, 8.022, 0.51, 17.385, 0.811);
    level(312);

    for (let i = -8; i <= 8; i++) {
        box(metal, steel, i * 0.936, 8.031, 0.235, 0.045, 0.228, 0.406);
    }

    box(metal, 0x24_33_57, 0, 3.181, 0.821, 1.221, 0.679, 0.097);
    panel(signs.door, 0xff_fb_ef, 0, 3.186, 0.881, 1.14, 0.495);
    flags(builder);
    level(157);
    handrails(builder, -2.889, 2.891, 3.621);

    for (const s of [-1, 1]) {
        handrails(builder, s * 5.869, s * 6.515, 3.621);
    }

    for (let i = -6; i <= 6; i++) {
        box(metal, 0xcc_cc_bd, i * 1.172, 3.961, 2.289, 0.022, 0.035, 3.289);
    }

    for (let i = -2; i <= 2; i++) {
        box(builder.lamp, builder.light(0xff_ef_d7), i * 2.319, 3.923, 2.442, 0.651, 0.044, 0.194);
    }

    level();
};

// repeated piers stand proud of the transoms, with a much sparser grid at the back
const collegeWall = (builder, width, n, seed, main = false) => {
    const {box, metal, matte, level} = builder;

    const masonry = {
        w: width,
        base: sill,
        h: course,
        tile: wallFinish.brick,
        color: 0xff_e6_ce,
        kind: wallStyle.transom,
        seed,
    };

    const brick = 0xa4_63_46;
    buildElevation(builder, {...masonry, rows: 4, n, width: main ? 1.763 : 1.885, height: 2.021});
    const cornice = sill + 4 * course;
    buildElevation(builder, {...masonry, base: cornice, h: beam - cornice, width: 0});

    buildElevation(builder, {
        ...masonry,
        base: -0.811,
        h: sill + 0.811,
        color: 0x9d_81_6b,
        width: 0,
    });

    box(matte, 0x77_55_4b, 0, sill - 0.067, 0.062, width + 0.037, 0.147, 0.152);
    box(metal, 0x52_4c_46, 0, beam - 0.052, 0.135, width + 0.493, 0.196, 0.455);
    const dx = width / n;

    for (let i = 0; i <= n; i++) {
        const x = (i - n * 0.5) * dx;

        if (main) {
            box(matte, brick, x, 8.675, 0.058, 0.377, 14.612, 0.258);

            buildElevation(builder, {
                ...masonry,
                x,
                w: 0.383,
                z: 0.193,
                base: sill - 0.069,
                h: 14.374,
                width: 0,
                seed: i * 0.047,
            });

            const head = i % 2 ? 0.131 : 0.092;
            box(matte, 0x93_53_35, x, beam - 0.242, 0.132, 0.426, head, 0.165);
        }

        if (i % 8 === 0 && i !== n) {
            buildRainPipe(builder, x + 0.337, beam + 0.039, 0.176);
        }

        if (i % 6 === 1 && !main) {
            buildCondenser(builder, x - 0.317, sill + course * 2 + 0.228, 0.083);
        }
    }

    level(312);

    for (const s of [0.138, 0.689]) {
        box(metal, graphite, 0, beam + s, -0.138, width + 0.028, 0.047, 0.058);
    }

    for (let i = 0; i <= n; i++) {
        box(metal, graphite, (i - n * 0.5) * dx, beam + 0.367, -0.147, 0.044, 0.697, 0.041);
    }

    if (main) {
        for (let i = 0; i < n; i++) {
            const x = (i + 0.5 - n * 0.5) * dx;

            for (let j = 0; j < 4; j++) {
                box(metal, steel, x, sill + course * j + 0.754, 0.084, 1.869, 0.071, 0.213);
            }

            if (i % 2) {
                box(matte, graphite, x, 0.488, 0.018, 0.455, 0.247, 0.067);
            }
        }
    }

    level();
};

const collegeGate = builder => {
    const {metal, box, level} = builder;
    const black = 0x30_30_30;
    const rail = (x, y, z, w, h, d) => box(metal, black, x, y, z, w, h, d);
    level(439);

    for (const x of [-5.398, -3.734, -0.112, 3.737, 5.398]) {
        rail(x, 1.088, 0, 0.131, 2.214, 0.157);
        box(metal, steel, x, 2.198, 0, 0.157, 0.052, 0.171);
    }

    for (const y of [0.425, 1.467, 1.872]) {
        rail(0, y, 0, 10.869, 0.057, 0.061);
    }

    level(183);

    for (let i = -35; i <= 35; i++) {
        rail(i * 0.152, 1.043, 0, 0.028, 2.032, 0.033);
    }

    for (const d of [-1, 1]) {
        const x = 6.625 * d;
        box(metal, blue, x, 1.095, 0.079, 2.767, 1.322, 0.051);
        builder.panel(builder.letters('ПРИЁМНАЯ'), 0xe7_ee_ff, x, 1.328, 0.117, 2.064, 0.375);
        builder.panel(builder.letters('КОМИССИЯ'), 0xe7_ee_ff, x, 0.944, 0.117, 2.068, 0.357);
    }

    level();
};

export const buildLeonovTechnologyUniversity = (builder, building) => {
    const {box, metal, pose, level} = builder;

    const corners = building.loops[0]
        .filter((_, i) => !(i % 2))
        .map((x, i) => builder.f.local(x * 0.1, building.loops[0][i * 2 + 1] * 0.1));

    for (let i = 0; i < corners.length; i++) {
        const [x, z] = corners[i],
            [u, v] = corners[(i + 1) % corners.length];

        const len = Math.hypot(u - x, v - z);
        const main = z > 36 && v > 36 && len > 96;
        const a = Math.atan2(z - v, x - u);

        if (main) {
            const center = UNIVERSITY_PORTICO + windowStep * 9.5,
                width = windowStep * 33;

            pose(center, 0, UNIVERSITY_FRONT_LINE, 0, () =>
                collegeWall(builder, width, 33, 0.7732, true),
            );

            for (const [innerX, innerU] of [
                [-72.78, center - width * 0.5],
                [center + width * 0.5, 26.043],
            ]) {
                if (innerU > innerX) {
                    box(
                        builder.matte,
                        0x98_59_38,
                        (innerX + innerU) * 0.5,
                        7.621,
                        UNIVERSITY_FRONT_LINE - 0.083,
                        innerU - innerX + 0.036,
                        16.392,
                        0.183,
                    );
                }
            }
        } else if (len > 1.526) {
            pose((x + u) * 0.5, 0, (z + v) * 0.5, a, () =>
                collegeWall(builder, len, Math.max(1, Math.round(len / 3.168)), 0.073 * i),
            );
        } else {
            box(
                builder.matte,
                0xa6_66_52,
                (x + u) * 0.5,
                7.647,
                (z + v) * 0.5,
                len + 0.024,
                16.028,
                0.116,
                a,
            );
        }
    }

    buildGlassRoof(builder, corners, beam, 0.171, 0x5b_50_47, 0x55_53_51);
    pose(UNIVERSITY_PORTICO, 0, UNIVERSITY_FRONT_LINE, 0, () => porch(builder));

    pose(
        UNIVERSITY_PORTICO,
        builder.ground(UNIVERSITY_PORTICO, UNIVERSITY_GATE_LINE),
        UNIVERSITY_GATE_LINE,
        0,
        () => collegeGate(builder),
    );

    level(398);

    for (let j = 0; j < 7; j++) {
        const x = -67.862 + j * 14.432;
        box(builder.matte, 0x89_50_3e, x, beam + 0.417, 27.331, 1.663, 1.043, 1.128);
        box(metal, steel, x, beam + 0.941, 27.331, 1.856, 0.119, 1.291);
    }

    // dark memorial plaque beside the two maples
    box(
        builder.granite,
        graphite,
        1.664,
        2.539,
        UNIVERSITY_FRONT_LINE + 0.216,
        0.591,
        0.773,
        0.085,
    );

    for (let j = 0; j < 7; j++) {
        box(
            metal,
            brass,
            1.667,
            2.732 - j * 0.05,
            UNIVERSITY_FRONT_LINE + 0.261,
            j % 3 === 0 ? 0.266 : 0.408,
            0.018,
            0.025,
        );
    }

    level();
};
