import * as T from 'three';

import {createSiteFrame} from '../site-frames.js';

import {stadiumTurnstileFrame} from './grounds.js';

const {PI} = Math;
const steel = 0x5c_63_67;
const graphite = 0x29_2f_33;
const blue = 0x2e_54_89;
const cherry = 0xbd_36_29;
const ivory = 0xee_e9_dc;
const grey = 0x9e_a0_a2;

const tower = (builder, x, z) => {
    const {box, rod, drum, level, matte, metal, lamp, ground} = builder;
    const y = ground(x, z);
    drum(metal, grey, x, y + 11.73, z, 0.485, 24.536, 0.206, 10);
    drum(matte, steel, x, y + 0.764, z, 0.793, 1.816, 0.654, 9);
    const a = Math.atan2(x, -z);
    box(metal, graphite, x, y + 23.17, z, 5.489, 2.4, 0.568, a, 0.308);

    const row = (u, h, d) => [
        x + Math.cos(a) * u - Math.sin(a) * d,
        y + h,
        z + Math.sin(a) * u + Math.cos(a) * d,
    ];

    const at = (u, h) => row(u, 23.04 + h, 0.406 + h * 0.318);
    box(metal, steel, ...row(0, 21.69, -0.321), 5.804, 0.178, 2.247, a);
    const tint = 0xab_b4_b9;

    for (let i = 0; i < 7; i++) {
        for (let j = 0; j < 3; j++) {
            const u = (i - 3) * 0.749,
                v = (j - 1) * 0.719;

            box(lamp, tint, ...at(u, v), 0.574, 0.552, 0.244, a, 0.308);
        }
    }

    level(325);

    for (const s of [-1, 1]) {
        rod(metal, steel, row(0.183 * s, 19.003, -0.077), row(2.601 * s, 21.646, -0.333), 0.193);
        rod(metal, steel, row(0.243 * s, 2.129, -0.474), row(0.243 * s, 21.613, -0.474), 0.06);
    }

    for (let i = 0; i < 47; i++) {
        rod(
            metal,
            steel,
            row(-0.232, 2.532 + i * 0.401, -0.474),
            row(0.232, 2.532 + i * 0.401, -0.474),
            0.046,
        );
    }

    level();
};

const goal = (builder, x) => {
    const {box, rod, level, ground, matte, metal} = builder;
    const y = ground(x, 0);
    const s = Math.sign(x);
    const point = (u, h, z) => [x + u * s, y + h, z];
    box(matte, ivory, x, y + 2.432, 0, 0.138, 0.141, 7.437);

    for (const d of [-3.663, 3.663]) {
        box(matte, ivory, x, y + 1.179, d, 0.14, 2.532, 0.139);
        rod(metal, grey, point(1.913, 0.02, d), point(1.083, 2.443, d), 0.069);
        box(metal, grey, ...point(0.525, 2.431, d), 1.08, 0.083, 0.086);
    }

    level(177);

    for (let k = -17; k <= 17; k++) {
        const z = k * 0.21;
        rod(matte, grey, point(1.88, 0.112, z), point(1.108, 2.394, z), 0.021);
        rod(matte, grey, point(0.061, 2.394, z), point(1.084, 2.394, z), 0.024);
    }

    for (let j = 0; j <= 11; j++) {
        box(matte, ivory, ...point(1.893 - j * 0.071, 0.081 + j * 0.213, 0), 0.019, 0.021, 7.159);

        for (const z of [-3.618, 3.618]) {
            box(
                matte,
                ivory,
                ...point(0.941 - j * 0.035, 0.081 + j * 0.211, z),
                1.891 - 0.069 * j,
                0.024,
                0.021,
            );
        }
    }

    level();
};

const score = (builder, x, name) => {
    const {box, ground, matte, panel, metal, graphic, light} = builder;
    const y = ground(x, 0);

    const face = graphic(
        `стадион ${name}`,
        896,
        336,
        (ctx, w, h) => {
            ctx.fillStyle = '#192327';
            ctx.fillRect(0, 0, w, h);
            ctx.font = '700 51px Arial';
            ctx.fillStyle = '#d5eff6';
            ctx.textAlign = 'center';
            ctx.fillText(`СТАДИОН  «${name}»`, 448, 65);
            ctx.fillStyle = '#f8b754';
            ctx.font = 'bold 119px Menlo';
            ctx.fillText('2  –  1', 448, 203);
            ctx.font = 'bold 38px Menlo';
            ctx.fillStyle = '#aed68d';
            ctx.fillText('КОРОЛЁВ       83:46       ГОСТИ', 448, 299);
            ctx.fillStyle = '#11212654';

            for (let i = 0; i < h; i += 5) {
                ctx.fillRect(0, i, w, 1.9);
            }
        },
        true,
    );

    for (const s of [-1, 1]) {
        box(metal, steel, x, y + 2.814, 2.76 * s, 0.531, 6.239, 0.475);
    }

    box(matte, graphite, x, y + 5.586, 0, 0.757, 3.538, 9.276);

    for (const s of [-1, 1]) {
        panel(
            face,
            light(0xff_ff_ff, 0.82),
            x + s * 0.399,
            y + 5.586,
            0,
            9.038,
            3.313,
            -s * PI * 0.5,
        );
    }
};

const grandstand = (builder, f) => {
    const {box, rod, panel, level, matte, metal, glass, lamp, light, letters, ground} = builder;
    const {side: s, rows, span, name} = f;
    const chaika = f.i === 1186;
    const top = f.stand * s;
    const y = ground(0, top);
    const step = 0.833;
    const rise = 0.396;
    const h = rows * rise;
    const depth = step * rows;
    let tint;

    if (chaika) {
        tint = cherry;
    } else if (s > 0) {
        tint = blue;
    } else {
        tint = f.i === 1310 ? 0x38_76_67 : blue;
    }

    const towards = s > 0 ? PI : 0;
    const groups = Math.ceil(span / 11.9);
    box(matte, 0x94_8f_88, 0, y + 0.336, top, span, 2.649, depth + 1.524);

    box(
        matte,
        grey,
        0,
        y + h * 0.5 + 0.749,
        top + s * (depth * 0.5 + 0.333),
        span,
        h + 2.354,
        0.632,
    );

    for (let j = 0; j < rows; j++) {
        const z = top + (j + 0.5 - rows * 0.5) * s * step;
        const base = 1.453 + y + rise * j;
        box(matte, ivory, 0, base, z, span, 0.821, step + 0.022);
        const w = span / groups;

        for (let i = 0; i < groups; i++) {
            const x = w * (i + 0.5 - groups * 0.5);
            let col;

            if (chaika) {
                col = cherry;
            } else {
                col = (i + j) % 5 === 0 ? ivory : tint;
            }

            box(matte, col, x, base + 0.525, z, w - 1.136, 0.211, 0.512);
            box(matte, col, x, base + 0.754, z + s * 0.234, w - 1.136, 0.314, 0.144);
            level(233);
            box(matte, grey, x - w * 0.5 + 0.104, base + 0.465, z - 0.188 * s, 1.091, 0.169, 0.429);
            const corners = Math.floor((w - 1.119) / 0.603);

            for (let k = 1; k < corners; k++) {
                const d = (k / corners - 0.5) * (w - 1.136);
                box(matte, 0x34_32_38, x + d, base + 0.762, z + s * 0.206, 0.033, 0.327, 0.152);
            }

            level();
        }
    }

    const front = top - s * (depth * 0.5 + 0.81);

    for (let j = 0; j <= groups; j++) {
        const x = (j / groups - 0.5) * (span - 0.293);
        box(metal, steel, x, y + 1.05, front, 0.136, 3.02, 0.162);

        for (const side of [-0.437, 0.437]) {
            box(metal, steel, x + side, y + 1.441, front, 0.065, 1.911, 0.07);
        }
    }

    for (const grandstandHeight of [1.764, 2.47]) {
        box(metal, grey, 0, y + grandstandHeight, front, span, 0.097, 0.097);
    }

    const length = chaika ? 18.32 : 24.63;
    const roof = y + h + 5.916;
    const ceiling = roof - 2.916;
    box(matte, 0xdb_d6_cc, 0, ceiling, top, length, 0.419, depth + 0.823);

    box(
        matte,
        grey,
        0,
        ceiling - 1.583,
        top + s * (depth * 0.5 - 0.228),
        length - 0.761,
        3.349,
        1.352,
    );

    for (const end of [-1, 1]) {
        for (const z of [-0.462, 0, 0.446]) {
            box(
                metal,
                ivory,
                (length * 0.5 - 1.17) * end,
                ceiling - 2.436,
                top + s * depth * z,
                0.284,
                4.876,
                0.297,
            );
        }

        const u = (length * 0.5 - 1.17) * end;
        box(metal, grey, u, ceiling - 0.362, top, 0.364, 0.534, depth + 0.332);

        rod(
            metal,
            grey,
            [u, ceiling - 2.388, top],
            [u, ceiling - 0.396, top - s * depth * 0.437],
            0.192,
        );

        rod(
            metal,
            grey,
            [u, ceiling - 2.143, top],
            [u, ceiling - 0.416, top + s * depth * 0.412],
            0.167,
        );
    }

    box(matte, ivory, 0, roof - 1.607, top + s * 1.517, length - 0.491, 3.189, 6.24);

    for (const dir of [-1, 1]) {
        const z = top + s * 1.517 + dir * 3.419;
        box(glass, 0x2f_45_4f, 0, roof - 1.397, z, length - 0.74, 2.313, 0.706);

        for (let j = -5; j <= 5; j++) {
            box(
                metal,
                steel,
                j * (length / 11.4),
                roof - 1.412,
                z + dir * 0.386,
                0.127,
                2.468,
                0.151,
            );
        }

        box(matte, graphite, 0, roof + 0.427, z, 14.206, 1.248, 1.961);

        panel(
            letters(`СТАДИОН  ${name}`),
            light(0xff_56_34, 0.874),
            0,
            roof + 0.471,
            z + dir * 1.008,
            12.84,
            0.889,
            dir > 0 ? 0 : PI,
        );

        for (const grandstandHeight of [0.413, 1.427]) {
            box(
                metal,
                steel,
                0,
                roof - 3.116 + grandstandHeight,
                top + dir * depth * 0.536,
                length,
                0.062,
                0.058,
            );
        }
    }

    if (!chaika) {
        const high = roof - 1.001;

        box(
            metal,
            steel,
            0,
            high,
            top - 0.819 * s,
            span + 0.471,
            0.233,
            depth + 3.893,
            0,
            0.062 * s,
        );

        box(matte, tint, 0, high + 0.223, front - 1.291 * s, span + 0.413, 0.765, 0.237);
        panel(letters(name), light(ivory), 0, high + 0.212, front - 1.43 * s, 6.18, 0.562, towards);

        for (let j = 0; j <= groups; j++) {
            const x = (j / groups - 0.5) * (span - 0.657);

            box(
                metal,
                steel,
                x,
                y + h * 0.57 + 4.613,
                top + s * (depth * 0.5 + 0.192),
                0.286,
                h + 6.106,
                0.439,
            );

            rod(
                metal,
                grey,
                [x, high - 0.733, front - 1.442 * s],
                [x, high - 1.728, top + 0.33 * s],
                0.165,
            );

            box(lamp, light(0xff_e4_bd, 0.252), x, high - 0.418, front, 0.934, 0.131, 0.341);
        }
    }

    level(305);

    for (let j = 0; j <= groups * 11; j++) {
        const x = (j / (groups * 11) - 0.5) * span;
        box(metal, grey, x, y + 1.623, front, 0.035, 1.589, 0.067);

        if (Math.abs(x) < length * 0.5) {
            box(metal, steel, x, roof - 2.229, top - s * depth * 0.536, 0.047, 1.024, 0.053);
        }
    }

    level();
};

const stadium = (builder, f) => {
    grandstand(builder, f);

    for (const [x, z] of f.masts) {
        tower(builder, x, z);
    }

    for (const x of f.signs) {
        score(builder, x, f.name);
    }

    for (const side of [-1, 1]) {
        goal(builder, side * f.w * 0.477);
    }

    const {metal, matte, box, level, ground, rod} = builder;
    level(239);

    for (const s of [-1, 1]) {
        for (const d of [-1, 1]) {
            const x = f.w * 0.476 * s;
            const z = f.l * 0.472 * d;
            const y = ground(x, z);
            box(metal, ivory, x, y + 0.737, z, 0.066, 1.664, 0.066);
            box(matte, cherry, x + 0.202, y + 1.411, z, 0.437, 0.316, 0.044);
        }
    }

    const z = (f.i === 1310 ? 40.683 : 41.79) * f.side;

    for (const x of [-16, 16]) {
        const y = ground(x, z);
        box(matte, 0x56_68_79, x, y + 2.318, z, 7.27, 0.138, 1.876);
        box(matte, grey, x, y + 1.072, z + f.side * 0.831, 7.13, 2.317, 0.173);

        for (const d of [-3.249, 3.249]) {
            rod(metal, steel, [x + d, y, z - 0.633], [x + d, y + 2.311, z - 0.691], 0.101);
        }

        for (let i = 0; i < 9; i++) {
            const u = x + (i - 4) * 0.69;
            box(matte, blue, u, y + 0.495, z, 0.561, 0.147, 0.45);
            box(matte, blue, u, y + 0.816, z + f.side * 0.259, 0.532, 0.56, 0.11);
        }
    }
};

const entrance = builder => {
    const {
        w: world,
        ground,
        metal,
        matte,
        lamp,
        glass,
        box,
        rod,
        panel,
        letters,
        light,
        level,
    } = builder;

    const color = 0xd3_98_78;

    for (const s of [-1, 1]) {
        for (const u of [4.93, 7.2, 12.6]) {
            const x = s * u;
            const y = ground(x, 0);
            const h = u > 9 ? 3.77 : 5.226;
            box(matte, color, x, y + h * 0.5, 0, 0.526, h, 0.516);
            box(matte, ivory, x, y + h + 0.083, 0, 0.716, 0.172, 0.661);
        }

        const panelLength = 7.613;

        for (const h of [0.236, 2.03]) {
            box(metal, ivory, 8.739 * s, ground(8.739 * s, 0) + h, 0, panelLength, 0.091, 0.087);
        }

        for (let j = 0; j < 33; j++) {
            box(
                metal,
                ivory,
                s * (5.068 + j * 0.23),
                ground(7.21 * s, 0) + 1.126,
                0,
                0.049,
                1.83,
                0.061,
            );
        }

        box(
            lamp,
            light(0xff_e0_b7),
            s * 4.944,
            ground(s * 4.93, 0) + 3.42,
            0.3,
            0.279,
            0.461,
            0.097,
        );
    }

    box(matte, ivory, 0, 4.488, 0, 10.384, 1.243, 0.617);
    panel(letters('СТАДИОН  «ВЫМПЕЛ»'), cherry, 0, 4.543, 0.334, 9.232, 0.721);
    box(metal, graphite, -19.21, 1.626, 0.019, 8.179, 3.741, 4.53);
    box(glass, 0x29_41_4a, -19.21, 1.636, 2.314, 7.26, 2.377, 0.129);

    for (let i = 0; i <= 6; i++) {
        box(metal, cherry, -22.79 + i * 1.194, 1.59, 2.447, 0.127, 2.559, 0.064);
    }

    panel(letters('В Е Л О П Р О К А Т'), light(0xd2_db_7c), -19.21, 3.144, 2.322, 6.416, 0.447);
    box(matte, grey, 16.81, 1.618, 0.1, 6.926, 3.617, 0.814);
    panel(letters('СПОРТИВНАЯ ШКОЛА'), cherry, 16.82, 2.793, 0.533, 5.746, 0.481);

    for (let j = 0; j < 3; j++) {
        const x = 14.75 + j * 2.08;
        box(matte, j === 2 ? steel : ivory, x, 1.491, 0.534, 1.829, 1.731, 0.054);

        for (let i = 0; i < 7; i++) {
            box(
                matte,
                j === 2 ? grey : steel,
                x,
                2.023 - i * 0.18,
                0.578,
                1.297 + 0.239 * Math.sin(i * 3.22),
                0.056,
                0.023,
            );
        }

        rod(metal, grey, [x, 0, 0.208], [x, 8.534, 0.208], 0.097);
    }

    level(222);
    const cloth = [];

    for (let i = 0; i < 3; i++) {
        const map = new T.PlaneGeometry(1.78, 1.083, 11, 4);
        const mat = new T.MeshBasicMaterial({side: T.DoubleSide, vertexColors: true});
        const t = new T.Mesh(map, mat);
        t.position.set(15.64 + i * 2.08, 7.758, 0.208);
        builder.group.add(t);

        const colors = [],
            pos = map.getAttribute('position');

        for (let k = 0; k < pos.count; k++) {
            let col;

            if (i === 0) {
                col = 0xae_26_1e;
            } else if (i === 1) {
                if (pos.getY(k) > 0.146) {
                    col = 0xfe_fe_fe;
                } else {
                    col = pos.getY(k) < -0.147 ? 0xb6_37_2e : 0x27_4b_a5;
                }
            } else {
                col = 0x27_58_85;
            }

            colors.push(...new T.Color(col));
        }

        map.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
        cloth.push({t, pos});
    }

    return time => {
        const distance = Math.hypot(
            world.uniforms.vehiclePos.value.x - builder.x,
            world.uniforms.vehiclePos.value.z - builder.z,
        );

        for (const {t, pos} of cloth) {
            t.visible = distance < 245;

            if (!t.visible) {
                continue;
            }

            for (let k = 0; k < pos.count; k++) {
                const v = pos.getX(k) + 0.89;

                pos.setZ(
                    k,
                    v *
                        (0.142 * Math.sin(v * 5.7 - time * 3.485 + pos.getY(k)) +
                            0.061 * Math.cos(v * 9.342 - time * 4.72)),
                );
            }

            pos.needsUpdate = true;
        }
    };
};

export const buildKorolyovStadiums = (site, data) => {
    for (const pitch of data.sports.stadiums) {
        site(createSiteFrame(pitch.x, pitch.z, pitch.a), p => stadium(p, pitch), 938);
    }

    site(stadiumTurnstileFrame, entrance, 424);
};
