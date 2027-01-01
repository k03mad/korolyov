import {createFieldLines, mat} from '../../../../city/furniture/sports-ground.js';

const clay = 0x94_4d_43;
const cream = 0xf2_ed_d6;
const rubber = 0x66_86_be;
const sand = 0xe6_da_b2;
const rose = 0xd9_ab_aa;

const {PI} = Math;
const lanes = [11.845, 12.92, 13.995, 15.07];

const circuit = (builder, r, h) => {
    const row = [];

    for (const side of [1, -1]) {
        for (let i = 0; i <= 36; i++) {
            const angle = PI * (i / 36 - 0.5);
            const x = -2.514 + side * (31.886 + r * Math.cos(angle));
            const z = 53.43 + side * r * Math.sin(angle);
            row.push([x, builder.ground(x, z) + h, z]);
        }

        for (let i = 1; i < 32; i++) {
            const x = -2.514 + side * 31.886 * (1 - i / 16);
            const z = 53.43 + side * r;
            row.push([x, builder.ground(x, z) + h, z]);
        }
    }

    return [...row, row[0]];
};

const buildCircuit = builder => {
    const {line} = createFieldLines(builder, 0.089);

    mat(builder, -49.47, -47.513, -46.245, 69.339, clay, 0.059);

    builder.skin(builder.matte, clay, [
        circuit(builder, lanes[0], 0.065),
        circuit(builder, lanes[3], 0.065),
    ]);

    builder.level(297);

    for (const r of lanes) {
        builder.line(builder.matte, cream, circuit(builder, r, 0.096), 0.057, 0.017);
        line(-34.4 - r, -47.47, -34.4 - r, 69.339, 0.056, cream);
    }

    for (const z of [-46.749, 56.106, 62.872, 68.527]) {
        line(-49.47, z, -46.245, z, 0.079, cream);
    }

    for (let i = 0; i < 3; i++) {
        line(
            20.165 + 2.42 * i,
            53.43 + lanes[i],
            20.165 + 2.42 * i,
            53.43 + lanes[i + 1],
            0.058,
            cream,
        );
    }

    builder.level();
};

// полосы цветной резиновой крошки по обе стороны дорожки
export const buildColouredMat = (builder, x, z, u, v, tones, scale = 1) => {
    const rows = [];

    for (let k = 0; k <= tones.length; k++) {
        rows.push(
            Array.from({length: 23}, (_, i) => {
                const a = x + ((u - x) * i) / 22;
                const y = z + ((v - z) * k) / tones.length;

                const b =
                    k === 0 || k === tones.length ? y : y + scale * Math.sin(i * 0.361 + k * 0.82);

                return [a, builder.ground(a, b) + 0.051, b];
            }),
        );
    }

    for (let k = 0; k < tones.length; k++) {
        builder.skin(builder.matte, tones[k], [rows[k + 1], rows[k]]);
    }
};

export const buildChessboard = (builder, x, z, step = 0.547) => {
    const side = step * 4;
    mat(builder, x - side, z - side, x + side, z + side, 0x33_36_3a, 0.082);
    builder.level(188);

    for (let i = 0; i < 8; i++) {
        for (let j = i % 2; j < 8; j += 2) {
            const u = x + (i - 4) * step,
                v = z + (j - 4) * step;

            mat(builder, u, v, u + step, v + step, cream, 0.103);
        }
    }

    builder.level();
};

const buildVolleyballCourt = builder => {
    mat(builder, -95.42, 49.618, -70.36, 68.264, 0x91_51_46);
    const {line} = createFieldLines(builder, 0.062);
    const centre = -82.866;
    line(centre, 54.44, centre, 63.44, 0.05);

    for (const side of [-1, 1]) {
        const x = centre + side * 9;
        const z = 58.94 + side * 4.5;
        line(x, 54.44, x, 63.44, 0.05);
        line(centre + side * 3, 54.44, centre + side * 3, 63.44, 0.05);
        line(centre - 9, z, centre + 9, z, 0.05);
        const v = 58.94 + side * 5.306;

        builder.box(
            builder.metal,
            0x1e_62_91,
            centre,
            builder.ground(centre, v) + 1.352,
            v,
            0.129,
            2.877,
            0.13,
        );
    }

    const point = (z, h) => [centre, builder.ground(centre, z) + h, z];
    builder.rod(builder.matte, cream, point(53.63, 2.408), point(64.25, 2.408), 0.062);
    builder.level(152);

    for (let i = 0; i <= 74; i++) {
        const z = 54.06 + i * 0.132;
        builder.rod(builder.matte, 0x2a_2d_32, point(z, 1.351), point(z, 2.403), 0.014);
    }

    for (let i = 0; i < 8; i++) {
        const y = 1.351 + i * 0.132;
        builder.rod(builder.matte, 0x2a_2d_32, point(54.06, y), point(63.828, y), 0.015);
    }

    builder.level();
};

export const buildRunningTrack = builder => {
    buildCircuit(builder);
    buildVolleyballCourt(builder);
    buildColouredMat(builder, -41.68, 46.116, -28.217, 61.244, [0xbd_a3_c7, cream, sand]);

    buildColouredMat(
        builder,
        -10.842,
        46.133,
        27.084,
        62.91,
        [sand, cream, 0x9c_c3_d4, rubber],
        1.484,
    );

    mat(builder, -68.667, 49.793, -54.246, 57.532, 0x86_bc_bb);
    mat(builder, -68.667, 57.532, -54.246, 68.392, rose);
    buildChessboard(builder, -58.163, 65.174);
    mat(builder, -65.692, -30.384, -52.941, -10.63, 0x9a_52_46);
    mat(builder, -65.692, -10.63, -52.941, 0.478, rubber);
    const {line, arc} = createFieldLines(builder, 0.071);
    line(-65.612, -10.63, -52.997, -10.63);
    arc(-59.271, -10.63, 3.546, 0, PI * 2);

    for (const s of [-1, 1]) {
        const x = -59.271 + 5.887 * s;
        line(x, -29.77, x, -0.147);
    }
};
